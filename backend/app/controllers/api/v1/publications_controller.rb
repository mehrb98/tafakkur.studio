# frozen_string_literal: true
module Api
  module V1
    class PublicationsController < BaseController
      def index; authorize Publication; render json: { data: current_organization.publications.order(created_at: :desc).map { |p| ::PlatformSerializers.publication(p) } }; end
      def show; authorize Publication; publication = current_organization.publications.find(params[:id]); render json: { data: ::PlatformSerializers.publication(publication) }; end
      def create; authorize Publication; result = Publications::Publish.call(organization: current_organization, **publication_params); return render_interactor_error(result) if result.failure?; render json: { data: ::PlatformSerializers.publication(result.publication) }, status: :created; end
      private
      def publication_params = params.permit(:video_id, :social_account_id, :social_channel_id, :title, :description).to_h.symbolize_keys
    end
  end
end
