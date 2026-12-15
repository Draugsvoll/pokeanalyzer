import { writeFile } from "node:fs/promises";
import {
  closePokemonProductExportDatabase,
  createPokemonProductExport,
} from "./pokemonProductExport.ts";

const catalog = await createPokemonProductExport();
const out = new URL("../../../pokemon-singles-export.json", import.meta.url);
await writeFile(out, catalog.json);
closePokemonProductExportDatabase();
const products = JSON.parse(catalog.json);
console.log(`wrote ${out.pathname}`);
console.log(`products ${products.length}`);
console.log(`bytes ${Buffer.byteLength(catalog.json)}`);
