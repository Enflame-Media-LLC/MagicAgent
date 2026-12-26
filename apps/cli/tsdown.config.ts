import { defineConfig } from 'tsdown';

/**
 * CLI bundle configuration.
 *
 * tsdown (rolldown) replaces pkgroll here because pkgroll requires the classic
 * TypeScript compiler API (typescript <= 5.x) for declaration bundling, while
 * tsdown works against TypeScript 5, 6, and 7 (tsgo). See HAP tooling notes.
 *
 * Output layout must match package.json "exports":
 *   dist/index.{mjs,cjs} + dist/index.d.{mts,cts}
 *   dist/lib.{mjs,cjs}   + dist/lib.d.{mts,cts}
 */
export default defineConfig({
    entry: {
        index: 'src/index.ts',
        lib: 'src/lib.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    clean: true,
    sourcemap: true,
    treeshake: true,
    minify: false,
    target: false,
    platform: 'node',
    // import.meta.url in CJS output / __dirname in ESM output
    shims: true,
});
