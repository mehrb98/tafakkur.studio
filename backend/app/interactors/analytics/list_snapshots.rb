# frozen_string_literal: true
module Analytics
  class ListSnapshots
    include Interactor
    def call
      scope = context.organization.analytics_snapshots.order(metric_date: :desc)
      scope = scope.where(platform: context.platform) if context.platform.present?
      context.snapshots = scope
    end
  end
end
