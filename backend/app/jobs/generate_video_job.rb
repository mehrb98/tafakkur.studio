# frozen_string_literal: true
class GenerateVideoJob < ApplicationJob
  queue_as :default
  def perform(job_id) = Ai::RequestGeneration.call(job_id: job_id)
end
