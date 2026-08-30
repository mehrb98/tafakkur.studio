# frozen_string_literal: true
module Api
  module V1
    class AnalyticsController < BaseController
      def overview; authorize :analytics, :overview?; result = Analytics::GenerateReport.call(organization: current_organization, platform: params[:platform]); render json: { data: result.report }; end
      def snapshots; authorize :analytics, :snapshots?; result = Analytics::ListSnapshots.call(organization: current_organization, platform: params[:platform]); render json: { data: result.snapshots.map { |s| ::PlatformSerializers.snapshot(s) } }; end
      def sync; authorize :analytics, :sync?; result = Analytics::Sync.call(organization: current_organization, social_account_id: params.require(:social_account_id), from: params[:from], to: params[:to]); return render_interactor_error(result) if result.failure?; head :accepted; end
    end
  end
end
