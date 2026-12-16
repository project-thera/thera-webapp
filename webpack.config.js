const path = require("path");
const { VueLoaderPlugin } = require("vue-loader");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const mode = process.env.NODE_ENV === "production" ? "production" : "development";

module.exports = {
  mode,
  devtool: false,
  entry: {
    application: path.resolve(__dirname, "app/javascript/packs/application.js"),
    admin: path.resolve(__dirname, "app/javascript/packs/admin.js")
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "app/assets/builds"),
    publicPath: "/assets/",
    // Propshaft must preserve the URLs that webpack embeds in the admin bundle.
    assetModuleFilename: "media/[name]-[contenthash].digested[ext]",
    chunkFilename: "[id]-[contenthash].digested.js"
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: "vue-loader"
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: "babel-loader"
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"]
      },
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"]
      },
      {
        test: /\.sass$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"]
      },
      {
        test: /\.(png|jpe?g|gif|svg|ico|woff2?|eot|ttf|otf)$/i,
        type: "asset/resource"
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
    new MiniCssExtractPlugin({ filename: "[name].css" })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "app/javascript"),
      vue$: "vue/dist/vue.esm-bundler.js"
    },
    extensions: [".js", ".vue", ".json"]
  },
  watchOptions: {
    ignored: ["**/node_modules", "**/app/assets/builds"]
  }
};
