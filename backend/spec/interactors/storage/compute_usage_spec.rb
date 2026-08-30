# frozen_string_literal: true

require "rails_helper"

RSpec.describe Storage::ComputeUsage do
  it "aggregates non-deleted files by type" do
    organization = create(:organization)
    create(:storage_file, organization: organization, file_type: "video", size_bytes: 10)
    create(:storage_file, organization: organization, file_type: "image", bucket: "images", size_bytes: 5)
    create(:storage_file, organization: organization, status: "deleted", size_bytes: 20)

    result = described_class.call(organization: organization)

    expect(result).to be_a_success
    expect(result.usage).to have_attributes(total_bytes: 15, video_bytes: 10, image_bytes: 5, file_count: 2)
    expect(result.overview[:available_bytes]).to eq(100.gigabytes - 15)
  end
end
