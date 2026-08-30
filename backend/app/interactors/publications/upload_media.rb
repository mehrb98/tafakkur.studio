# frozen_string_literal: true

module Publications
  class UploadMedia
    include Interactor

    def call
      file = context.video.storage_file
      if file
        result = Storage::GenerateSignedUrl.call(
          organization: context.organization,
          file_id: file.id,
          expires_in: 3600
        )
        return context.fail!(error_code: result.error_code, error_message: result.error_message) if result.failure?

        context.video_file_url = result.url
      else
        assets = context.video.seo_metadata.is_a?(Hash) ? context.video.seo_metadata["assets"] : nil
        mock_url = assets.is_a?(Hash) && (assets.dig("animation", "url") || assets.dig("animation", "path") || assets["animation"])
        context.video_file_url = mock_url.presence || "https://example.local/mock/#{context.video.id}.mp4"
      end

      context.publication.update!(status: "uploading")
    end
  end
end
