const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const WebpackAssetsManifest = require('webpack-assets-manifest');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'static/js/[name].[contenthash:8].js',
    publicPath: 'http://localhost:5001/',
    uniqueName: 'app-c1'
  },
  resolve: {
    extensions: ['.js', '.jsx', '.json']
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html'
    }),
    new WebpackAssetsManifest({
      output: 'asset-manifest.json',
      publicPath: true,
      customize: (entry, original, manifest, asset) => {
        return {
          key: entry.key,
          value: entry.value
        };
      }
    })
  ],
  devServer: {
    port: 5001,
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    historyApiFallback: true
  }
};
