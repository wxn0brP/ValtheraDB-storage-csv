import { ValtheraClass } from "@wxn0brp/db-core";
import { AdapterCsv } from "./adapter.js";
export function createCsvValthera(opts) {
    const csvStorage = new AdapterCsv(opts);
    return new ValtheraClass({
        adapter: csvStorage,
    });
}
export const DYNAMIC = {
    def: (opts) => new AdapterCsv(opts),
};
