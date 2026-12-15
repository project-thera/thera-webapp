# MariaDB Connector/C 3.4 turns on TLS peer verification by default. This app's
# MariaDB 10.5 server does not serve TLS, so opt out before the client loads.
ENV['MARIADB_TLS_DISABLE_PEER_VERIFICATION'] ||= '1'

ENV['BUNDLE_GEMFILE'] ||= File.expand_path('../Gemfile', __dir__)

require 'bundler/setup' # Set up gems listed in the Gemfile.
require 'bootsnap/setup' # Speed up boot time by caching expensive operations.
