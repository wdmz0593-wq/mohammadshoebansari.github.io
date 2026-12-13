source "https://rubygems.org"

# Pins Jekyll and plugins to exactly the versions GitHub Pages uses,
# so a local build matches the live site.
gem "github-pages", group: :jekyll_plugins

# Needed for `bundle exec jekyll serve` on Ruby 3.x
gem "webrick"

# Windows only
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
gem "wdm", "~> 0.1", platforms: [:mingw, :x64_mingw, :mswin]
