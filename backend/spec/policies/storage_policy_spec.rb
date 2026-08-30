# frozen_string_literal: true

require "rails_helper"

RSpec.describe StoragePolicy do
  subject(:policy) { described_class.new(user, :storage) }

  let(:user) { create(:user) }

  it "denies access without storage permissions" do
    expect(policy.overview?).to be(false)
    expect(policy.create?).to be(false)
  end

  it "allows each action for a fully permitted user" do
    user = create(:user, :with_all_storage_permissions)
    policy = described_class.new(user, :storage)

    expect(policy.overview?).to be(true)
    expect(policy.create?).to be(true)
    expect(policy.cleanup_execute?).to be(true)
    expect(policy.settings?).to be(true)
  end
end
