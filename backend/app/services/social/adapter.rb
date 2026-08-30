# frozen_string_literal: true

module Social
  class Adapter
    def connect_url(*) = raise NotImplementedError
    def exchange_token(*) = raise NotImplementedError
    def upload_and_publish(*) = raise NotImplementedError
    def fetch_analytics(*) = raise NotImplementedError
    def fetch_comments(*) = raise NotImplementedError
    def reply_to_comment(*) = raise NotImplementedError
  end
end
