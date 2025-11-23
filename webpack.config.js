const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './src/index.tsx',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.[contenthash].js',
        clean: true,
        publicPath: '/',
    },
    resolve: {
        extensions: ['.ts', '.tsx', '.js'],
    },
    module: {
        rules: [
            { test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ },
            { test: /\.css$/, use: ['style-loader', 'css-loader'] },
        ],
    },
    plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
    devServer: {
        static: './dist',
        historyApiFallback: true,
        port: 3000,
        // 👇 en array
        proxy: [
            {
                context: ['/api'],
                target: 'https://itx-frontend-test.onrender.com',
                changeOrigin: true,
                secure: true,          // si el destino es https y certificado válido
                // logLevel: 'debug',   // útil para diagnosticar
            },
        ],
    },
};
