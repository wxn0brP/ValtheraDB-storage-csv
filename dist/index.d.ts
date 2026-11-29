import { ValtheraClass } from "@wxn0brp/db-core";
import { AdapterCsv, Opts } from "./adapter.js";
export declare function createCsvValthera(opts: Opts): ValtheraClass;
export declare const DYNAMIC: {
    def: (opts: Opts) => AdapterCsv;
};
