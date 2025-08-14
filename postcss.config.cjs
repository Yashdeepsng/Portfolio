module.exports = {
  plugins: [
    require('@tailwindcss/postcss')({
      config: './tailwind.config.cjs' // or .js if you're using JS and not ESM
    }),
    require('autoprefixer')
  ]
}
