# frozen_string_literal: true

module Ai
  class GenerateVideo
    include Interactor

    def call
      attrs = video_attributes
      
      return context.fail!(error_code: "validation_error", error_message: "title is required") if attrs[:title].blank?
      return context.fail!(error_code: "validation_error", error_message: "topic is required") if attrs[:topic].blank?

      video = context.organization.videos.create(attrs.merge(status: "generating"))
      
      unless video.persisted?
        return context.fail!(error_code: "validation_error", error_message: video.errors.full_messages.to_sentence)
      end

      job = video.video_generation_jobs.create!(
        organization: context.organization,
        status: "queued",
        request_payload: attrs.merge(video_id: video.id).stringify_keys
      )
      
      video.update!(generation_job_id: job.id.to_s)

      if inline_generation?
        GenerateVideoJob.perform_now(job.id)
      else
        GenerateVideoJob.perform_later(job.id)
      end

      context.video = video.reload
      context.video_generation_job = job.reload
    end

    private

    def video_attributes
      context.video_attributes.to_h.symbolize_keys.slice(
        :title, :description, :topic, :style, :language, :script, :storyboard, :seo_metadata, :tags, :category
      )
    end

    def inline_generation?
      ActiveModel::Type::Boolean.new.cast(ENV.fetch("AI_INLINE", Rails.env.development? ? "true" : "false"))
    end
  end
end
