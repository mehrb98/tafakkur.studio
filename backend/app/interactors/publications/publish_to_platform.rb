# frozen_string_literal: true
module Publications
  class PublishToPlatform
    include Interactor
    def call
      context.platform_result = Social::AdapterFactory.for(context.publication.platform).upload_and_publish(context.publication, context.video_file_url)
    rescue StandardError => e
      context.publication&.update(status: "failed", error_message: e.message)
      context.fail!(error_code: "publish_failed", error_message: e.message)
    end
  end
end
