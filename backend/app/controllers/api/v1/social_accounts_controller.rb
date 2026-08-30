# frozen_string_literal: true
module Api
  module V1
    class SocialAccountsController < BaseController
      def index; authorize SocialAccount; render json: { data: SocialAccounts::List.call(organization: current_organization).social_accounts.map { |a| ::PlatformSerializers.account(a) } }; end
      def create; authorize SocialAccount; render_account(SocialAccounts::Connect.call(organization: current_organization, **account_params), :created); end
      def destroy; authorize SocialAccount; render_account(SocialAccounts::Disconnect.call(organization: current_organization, account_id: params[:id])); end
      def refresh; authorize SocialAccount, :refresh?; render_account(SocialAccounts::RefreshToken.call(organization: current_organization, account_id: params[:id])); end
      private
      def account_params = params.permit(:platform, :account_name, :code).to_h.symbolize_keys
      def render_account(result, status = :ok); return render_interactor_error(result) if result.failure?; render json: { data: ::PlatformSerializers.account(result.social_account) }, status: status; end
    end
  end
end
