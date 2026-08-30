# frozen_string_literal: true

require "rails_helper"

RSpec.describe Storage::Cleanup do
  let(:organization) { create(:organization) }
  let(:client) { instance_double(Minio::Client, delete_object: true) }

  before { allow(Minio::Client).to receive(:new).and_return(client) }

  it "deletes selected files and recalculates usage" do
    file = create(:storage_file, organization: organization, size_bytes: 10)

    result = described_class.call(organization: organization, file_ids: [file.id], action: "delete")

    expect(result).to be_a_success
    expect(file.reload.status).to eq("deleted")
    expect(result.usage.total_bytes).to eq(0)
    expect(client).to have_received(:delete_object).with(bucket: file.bucket, key: file.object_key)
  end
end
