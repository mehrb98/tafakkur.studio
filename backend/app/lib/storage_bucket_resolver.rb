# frozen_string_literal: true

class StorageBucketResolver
  BUCKETS = {
    "video" => "videos",
    "image" => "images",
    "audio" => "audio",
    "subtitle" => "subtitles",
    "thumbnail" => "thumbnails",
    "temporary" => "temporary"
  }.freeze

  def self.resolve(file_type)
    BUCKETS.fetch(file_type.to_s)
  end

  def self.all
    BUCKETS.values
  end
end
