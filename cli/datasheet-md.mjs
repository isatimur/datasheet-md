#!/usr/bin/env node
// Entry point for `npx datasheet-md`. A thin wrapper: the engine lives inside the
// skill folder, so a skill installed on its own carries the same CLI.
import { main } from '../skills/datasheet-md/scripts/datasheet-md.mjs';

main();
