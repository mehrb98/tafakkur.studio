# frozen_string_literal: true

require "rails_helper"

RSpec.describe "Storage files API", type: :request do
  let(:user) { create(:user, :with_all_storage_permissions) }
  let(:headers) { { "Authorization" => "Bearer #{JwtService.encode(user).first}" } }

  describe "GET /api/v1/storage/files" do
    it "requires authentication" do
      get "/api/v1/storage/files"
      expect(response).to have_http_status(:unauthorized)
    end

    it "lists only the current organization's files" do
      file = create(:storage_file, organization: user.organization)
      get "/api/v1/storage/files", headers: headers

      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body).dig("data", 0, "id")).to eq(file.id)
    end
  end

  describe "POST /api/v1/storage/files" do
    it "creates a file through the upload interactor" do
      result = Interactor::Context.build(storage_file: build(:storage_file, organization: user.organization))
      allow(Storage::Upload).to receive(:call).and_return(result)
      upload = Rack::Test::UploadedFile.new(StringIO.new("body"), "video/mp4", original_filename: "clip.mp4")

      post "/api/v1/storage/files", params: { file: upload, type: "video" }, headers: headers

      expect(response).to have_http_status(:created)
      expect(Storage::Upload).to have_received(:call)
    end
  end
end
