# frozen_string_literal: true

module Ai
  class RequestGeneration
    include Interactor

    def call
      job = VideoGenerationJob.find_by(id: context.job_id)
      
      return context.fail!(error_code: "not_found", error_message: "Generation job not found") unless job

      job.update!(status: "running", started_at: Time.current)
      video = job.video
      
      payload = {
        job_id: job.id.to_s,
        organization_id: job.organization_id,
        topic: video.topic.presence || video.title,
        style: video.style.presence || "educational",
        language: video.language.presence || "en",
        callback_url: callback_url_for(job)
      }

      result = AiService::Client.new.start_generation(payload)
      
      job.update!(result_payload: result)
      
      if result.is_a?(Hash) && result["status"].to_s == "completed" && result["result"].present?
        Ai::HandleCallback.call(job_id: job.id, payload: result.merge("status" => "completed"))
      end

      context.video_generation_job = job
      context.result = result
    rescue StandardError => e
      job&.update(status: "failed", error_message: e.message, finished_at: Time.current)
      job&.video&.update(status: "failed", error_message: e.message)
      context.fail!(error_code: "ai_service_error", error_message: e.message)
    end

    private

    def callback_url_for(job)
      base = ENV.fetch("RAILS_INTERNAL_URL", ENV.fetch("RAILS_API_URL", "http://localhost:3001"))
      "#{base.chomp('/')}/api/v1/ai/callbacks/generations/#{job.id}"
    end
  end
end
