# frozen_string_literal: true
module Analytics
  class QueueSync
    include Interactor
    def call
      AnalyticsSyncJob.perform_later(context.organization.id, context.social_account.id)
    end
  end
end
