# frozen_string_literal: true

require "rails_helper"

RSpec.describe Storage::Upload do
  let(:organization) { create(:organization) }
  let(:client) { instance_double(Minio::Client, put_object: true) }
  let(:file) { { io: StringIO.new("upload body"), filename: "clip.mp4", content_type: "video/mp4", size: 11 } }

  before { allow(Minio::Client).to receive(:new).and_return(client) }

  it "stores an object and creates its file record" do
    result = described_class.call(organization: organization, file: file, type: "video")

    expect(result).to be_a_success
    expect(result.storage_file).to be_persisted
    expect(result.storage_file).to have_attributes(bucket: "videos", file_type: "video")
    expect(client).to have_received(:put_object).with(hash_including(bucket: "videos", content_type: "video/mp4"))
  end
end
