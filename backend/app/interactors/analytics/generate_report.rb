# frozen_string_literal: true
module Analytics
  class GenerateReport
    include Interactor
    def call
      scope = context.organization.analytics_snapshots
      scope = scope.where(platform: context.platform) if context.platform.present?
      context.report = %i[views watch_time_seconds likes comments_count shares followers].index_with { |metric| scope.sum(metric) }.merge(engagement_rate: scope.average(:engagement_rate).to_f)
    end
  end
end
