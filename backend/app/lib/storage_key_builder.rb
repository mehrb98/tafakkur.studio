# frozen_string_literal: true

class StorageKeyBuilder
  PREFIXES = {
    "video" => "generated",
    "image" => "characters",
    "audio" => "voiceovers",
    "subtitle" => "srt",
    "thumbnail" => "thumbnails",
    "temporary" => "ai-renders"
  }.freeze

  def self.build(type:, filename:)
    ext = File.extname(filename).presence || ""
    prefix = PREFIXES.fetch(type.to_s, "misc")
    "#{prefix}/#{SecureRandom.uuid}#{ext}"
  end
end
