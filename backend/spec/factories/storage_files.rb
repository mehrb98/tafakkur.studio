# frozen_string_literal: true

FactoryBot.define do
  factory :storage_file do
    organization
    bucket { "videos" }
    sequence(:object_key) { |n| "generated/#{n}.mp4" }
    filename { "clip.mp4" }
    file_type { "video" }
    mime_type { "video/mp4" }
    size_bytes { 1024 }
    status { "ready" }
    sequence(:checksum) { |n| "checksum-#{n}" }
    source { "upload" }
    metadata { {} }
  end
end
