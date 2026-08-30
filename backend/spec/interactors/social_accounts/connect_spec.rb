# frozen_string_literal: true
require "rails_helper"

RSpec.describe SocialAccounts::Connect do
  it "connects a mock development account" do
    result = described_class.call(organization: create(:organization), platform: "youtube", account_name: "Studio")
    expect(result).to be_success
    expect(result.social_account.status).to eq("connected")
  end
end
