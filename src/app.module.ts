import { Module } from "@nestjs/common";
import { CouchbaseModule } from "./config/couchbase.module";
import { AuthModule } from "./auth/auth.module";


import * as dotenv from "dotenv";
dotenv.config();

@Module({
  imports: [CouchbaseModule, AuthModule, ],
})
export class AppModule {}
