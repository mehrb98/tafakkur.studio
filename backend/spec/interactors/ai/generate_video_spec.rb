# frozen_string_literal: true
require "rails_helper"

RSpec.describe Ai::GenerateVideo do
  let(:organization) { create(:organization) }
  it "creates a queued generation and enqueues work" do
    expect { described_class.call(organization: organization, video_attributes: { title: "Faith" }) }.to have_enqueued_job(GenerateVideoJob)
    result = described_class.call(organization: organization, video_attributes: { title: "Mercy" })
    expect(result).to be_success
    expect(result.video.status).to eq("generating")
    expect(result.video_generation_job.status).to eq("queued")
  end
end
