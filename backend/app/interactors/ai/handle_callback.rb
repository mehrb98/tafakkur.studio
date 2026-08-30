# frozen_string_literal: true

module Ai
  class HandleCallback
    include Interactor

    def call
      job = VideoGenerationJob.find_by(id: context.job_id)
      return context.fail!(error_code: "not_found", error_message: "Generation job not found") unless job

      payload = context.payload.to_h.deep_stringify_keys
      result = payload["result"].is_a?(Hash) ? payload["result"] : payload
      success = payload["status"].to_s.in?(%w[completed generated success])

      job.update!(
        result_payload: payload,
        status: success ? "completed" : "failed",
        finished_at: Time.current,
        error_message: payload["error_message"] || payload["error"]
      )

      video_attrs = {
        status: success ? "generated" : "failed",
        error_message: payload["error_message"] || payload["error"]
      }

      if success
        script = result["script"]
        video_attrs[:script] = script.is_a?(Hash) ? (script["body"] || script["text"] || script.to_json) : script.to_s if script.present?
        video_attrs[:storyboard] = normalize_storyboard(result["storyboard"]) if result["storyboard"].present?
        seo = result["seo"].is_a?(Hash) ? result["seo"] : {}
        assets = {
          "animation" => result["animation"],
          "image" => result["image"],
          "voice" => result["voice"],
          "subtitle" => result["subtitle"],
          "character" => result["character"],
          "research" => result["research"]
        }.compact
        existing = job.video.seo_metadata.is_a?(Hash) ? job.video.seo_metadata : {}
        video_attrs[:seo_metadata] = existing.merge(seo.stringify_keys).merge("assets" => assets)
        video_attrs[:status] = "ready" if video_attrs[:script].present?
      end

      job.video.update!(video_attrs)
      context.video_generation_job = job
      context.video = job.video.reload
    end

    private

    def normalize_storyboard(raw)
      return raw if raw.is_a?(Hash) || raw.is_a?(Array)
      { "raw" => raw.to_s }
    end
  end
end
