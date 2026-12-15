source 'https://rubygems.org'
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

ruby '4.0.10'

gem 'rails', '~> 8.1.4'
gem 'mysql2', '~> 0.5'
gem 'puma', '~> 6.6'
gem 'propshaft'
gem 'jsbundling-rails'
gem 'jbuilder', '~> 2.13'
gem 'bootsnap', '>= 1.18.4', require: false
gem 'rails-i18n', '~> 8.0.0'
# Ruby 4 no longer ships cgi as a default gem.
gem 'cgi'

gem 'carrierwave', '~> 3.1'
gem 'carrierwave-base64'
gem 'devise', '~> 5.0.4'
gem 'devise-i18n', '~> 1.15'
gem 'discard', '~> 1.4'
gem 'faker'
gem 'jsonapi-resources', github: 'speee/jsonapi-resources', tag: 'v26.1.1'
gem 'jsonapi-authorization', path: 'vendor/gems/jsonapi-authorization'
gem 'jsonapi-utils', path: 'vendor/gems/jsonapi-utils'
gem 'pundit', '~> 2.5'
gem 'ransack', '~> 4.3'

group :development, :test do
  gem 'byebug', platforms: [:mri, :mingw, :x64_mingw]
end

group :development do
  gem 'web-console', '>= 4.2.0'
  gem 'listen', '~> 3.9'
  gem 'spring'
  gem 'spring-watcher-listen', '~> 2.1.0'
  gem 'awesome_print'
  gem 'better_errors'
  gem 'binding_of_caller'
  gem 'rails-erd'
end

group :test do
  gem 'capybara', '>= 3.40'
  gem 'selenium-webdriver'
end
