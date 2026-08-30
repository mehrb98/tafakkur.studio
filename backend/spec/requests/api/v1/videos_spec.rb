# frozen_string_literal: true
require "rails_helper"

RSpec.describe "Videos API", type: :request do
  it "lists videos for an authorized user" do
    organization = create(:organization)
    user = create(:user, organization: organization)
    permission = Permission.create!(key: "videos.view")
    OrganizationMembership.create!(user: user, organization: organization, permission: permission)
    create(:video, organization: organization)
    token, = JwtService.encode(user)
    get "/api/v1/videos", headers: { "Authorization" => "Bearer #{token}" }
    expect(response).to have_http_status(:ok)
  end
end
