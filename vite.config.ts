import type { UserConfig as VitestUserConfig } from 'vitest/config';
import type { Options } from '@vitejs/plugin-react';
import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import path from 'path';
import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import WindiCSS from 'vite-plugin-windicss';
import svgr from 'vite-plugin-svgr';

const reactSetting: Options = {
    jsxImportSource: '@emotion/react',
    jsxRuntime: 'automatic',
    // babel: {
    //     plugins: [
    //         '@emotion',
    //         {
    //             // sourceMap is on by default but source maps are dead code eliminated in production
    //             sourceMap: true,
    //             autoLabel: 'dev-only',
    //             labelFormat: '[local]',
    //             cssPropOptimization: true,
    //         },
    //     ],
    // },
};

type CombinedConfig = Parameters<typeof defineConfig>[0] & {
    test: VitestUserConfig['test'];
};

// https://vitejs.dev/config/
export default defineConfig({
    base: './',
    server: {
        host: '0.0.0.0',
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setup.ts',
        // setupFiles: path.resolve(
        //     __dirname,
        //     'src/components/setup.ts'
        // ),
        reporters: 'verbose',
        css: {
            modules: {
                classNameStrategy: 'non-scoped',
            },
        },
    },
    plugins: [
        react(reactSetting),
        WindiCSS(),
        svgr(),
        createSvgIconsPlugin({
            // 指定需要缓存的图标文件夹  Specify the icon folder that needs to be cached
            iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
            // 指定symbolId格式  Specify the format of symbolId
            symbolId: 'icon-[dir]-[name]',
            /**
             * 自定义插入位置  Customize the insertion position
             * @default: body-last
             */
            inject: 'body-last',

            /**
             * custom dom id
             * @default: __svg__icons__dom__
             */
            customDomId: '__svg__icons__dom__',
        }),
    ],
    css: {
        modules: {
            localsConvention: 'camelCase',
        },
        postcss: {
            plugins: [
                autoprefixer({
                    grid: 'no-autoplace',
                }),
            ],
        },
    },
    resolve: {
        alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
    },
    esbuild: {
        // jsxFactory:"jsx",
        // // jsxFactory:"",

        // jsxInject:`/** @jsx jsx */\n import { jsx } from '@emotion/react'`,
        define: {
            this: 'window',
        },
    },
} as CombinedConfig);
