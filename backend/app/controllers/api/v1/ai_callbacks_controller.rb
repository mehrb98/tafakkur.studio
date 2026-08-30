# frozen_string_literal: true

module Api
  module V1
    class AiCallbacksController < ApplicationController
      def generation
        unless valid_ai_token?
          return render json: { error: { code: "unauthorized", message: "Invalid AI callback token" } },
                        status: :unauthorized
        end

        result = Ai::HandleCallback.call(
          job_id: params[:job_id],
          payload: params.to_unsafe_h.except("controller", "action", "job_id")
        )
        if result.failure?
          return render json: { error: { code: result.error_code, message: result.error_message } },
                        status: :unprocessable_entity
        end

        render json: { data: ::PlatformSerializers.video(result.video) }
      end

      private

      def valid_ai_token?
        provided = request.headers["X-AI-Token"].presence || request.headers["X-AI-Service-Token"].to_s
        expected = ENV.fetch("AI_CALLBACK_TOKEN") { ENV.fetch("AI_SERVICE_INTERNAL_TOKEN", "development-ai-token") }
        return false if provided.blank? || expected.blank?

        ActiveSupport::SecurityUtils.secure_compare(provided, expected)
      end
    end
  end
end
