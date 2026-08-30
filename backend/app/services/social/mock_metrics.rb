# frozen_string_literal: true

require "zlib"

module Social
  module MockMetrics
    module_function

    def analytics_for(account, from:, to:)
      seed = Zlib.crc32("#{account.platform}-#{account.id}")
      (from.to_date..to.to_date).map.with_index do |date, index|
        day_seed = seed + index
        {
          metric_date: date,
          views: 80 + (day_seed % 420),
          watch_time_seconds: 600 + (day_seed % 3600),
          likes: 5 + (day_seed % 90),
          comments_count: 1 + (day_seed % 25),
          shares: day_seed % 40,
          followers: 1000 + (day_seed % 5000),
          engagement_rate: ((3.0 + (day_seed % 50) / 10.0)).round(2),
          raw: { account_id: account.external_account_id, mocked: true }
        }
      end
    end

    def comments_for(publication)
      [
        {
          external_comment_id: "#{publication.platform}-c1-#{publication.id}",
          author_name: "Alex Viewer",
          author_external_id: "user-alex",
          body: "This was super helpful — more like this!",
          posted_at: 2.hours.ago
        },
        {
          external_comment_id: "#{publication.platform}-c2-#{publication.id}",
          author_name: "Sam Creator",
          author_external_id: "user-sam",
          body: "Can you cover advanced tips next?",
          posted_at: 1.hour.ago
        }
      ]
    end
  end
end
