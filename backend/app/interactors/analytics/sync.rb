# frozen_string_literal: true
module Analytics
  class Sync
    include Interactor
    def call
      account = context.organization.social_accounts.find_by(id: context.social_account_id)
      return context.fail!(error_code: "not_found", error_message: "Social account not found") unless account
      from = (context.from || 30.days.ago.to_date).to_date; to = (context.to || Date.current).to_date
      Social::AdapterFactory.for(account.platform).fetch_analytics(account, from: from, to: to).each do |metric|
        snapshot = context.organization.analytics_snapshots.find_or_initialize_by(platform: account.platform, metric_date: metric[:metric_date], social_account: account, publication_id: metric[:publication_id])
        snapshot.assign_attributes(metric.except(:publication_id)); snapshot.save!
      end
      context.social_account = account
    rescue StandardError => e
      context.fail!(error_code: "analytics_sync_failed", error_message: e.message)
    end
  end
end
