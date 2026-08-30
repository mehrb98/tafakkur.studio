# frozen_string_literal: true

module Ai
  class GenerateScript
    include Interactor
    
    def call
      context.result = AiService::Client.new.run_agent("script", context.payload.to_h)
    rescue StandardError => e
      context.fail!(error_code: "ai_service_error", error_message: e.message)
    end
  end
end
