import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { v4 as uuidv4 } from "uuid";
import {
  COUCHBASE_CONNECTION,
  CouchbaseConnection,
  couchbaseBucketName,
} from "../config/couchbase.connection";
import { Class } from "./interfaces/class.interface";
import { CreateClassDto } from "./dto/create-class.dto";
import { UpdateClassDto } from "./dto/update-class.dto";

const DOC_PREFIX = "class::";

@Injectable()
export class ClassService {
  constructor(
    @Inject(COUCHBASE_CONNECTION)
    private readonly couchbase: CouchbaseConnection
  ) {}

  /** CREATE - add a new class document */
  async create(dto: CreateClassDto): Promise<Class> {
    const id = uuidv4();
    const docId = DOC_PREFIX + id;
    const newClass: Class = { ...dto, id };

    await this.couchbase.collection.insert(docId, newClass);
    return newClass;
  }

  /** READ (single) - get one class by id */
  async findOne(id: string): Promise<Class> {
    const docId = DOC_PREFIX + id;
    try {
      const result = await this.couchbase.collection.get(docId);
      return result.content as Class;
    } catch (err) {
      throw new NotFoundException(`Class with id ${id} not found`);
    }
  }

  /** READ (all) - get all classes via a simple N1QL query */
  async findAll(): Promise<Class[]> {
    const query = `SELECT c.* FROM \`${couchbaseBucketName}\` c WHERE META(c).id LIKE '${DOC_PREFIX}%'`;
    const result = await this.couchbase.cluster.query(query);
    return result.rows as Class[];
  }

  /** UPDATE - update an existing class by id */
  async update(id: string, dto: UpdateClassDto): Promise<Class> {
    const existing = await this.findOne(id); // throws if not found
    const docId = DOC_PREFIX + id;
    const updatedClass: Class = { ...existing, ...dto, id };

    await this.couchbase.collection.replace(docId, updatedClass);
    return updatedClass;
  }

  /** DELETE - remove a class by id */
  async remove(id: string): Promise<{ message: string }> {
    const docId = DOC_PREFIX + id;
    try {
      await this.couchbase.collection.remove(docId);
      return { message: "Class deleted successfully" };
    } catch (err) {
      throw new NotFoundException(`Class with id ${id} not found`);
    }
  }
}

