# frozen_string_literal: true
module Api
  module V1
    class VideosController < BaseController
      def index; authorize Video; render json: { data: ::PlatformSerializers.video_collection(Videos::List.call(organization: current_organization).videos) }; end
      def show; authorize Video; render_result(Videos::Show.call(organization: current_organization, video_id: params[:id])); end
      def create; authorize Video; render_result(Videos::Create.call(organization: current_organization, attributes: video_params), :created); end
      def update; authorize Video; render_result(Videos::Update.call(organization: current_organization, video_id: params[:id], attributes: video_params)); end
      def destroy; authorize Video; result = Videos::Delete.call(organization: current_organization, video_id: params[:id]); return render_interactor_error(result) if result.failure?; head :no_content; end
      def archive; authorize Video, :archive?; render_result(Videos::Archive.call(organization: current_organization, video_id: params[:id])); end
      def restore; authorize Video, :restore?; render_result(Videos::Restore.call(organization: current_organization, video_id: params[:id])); end
      def generate; authorize Video, :generate?; render_result(Ai::GenerateVideo.call(organization: current_organization, video_attributes: video_params), :accepted); end
      
      private
      
      def video_params = params.permit(:title, :description, :topic, :style, :language, :script, :category, tags: [], storyboard: {}, seo_metadata: {}).to_h.symbolize_keys
      def render_result(result, status = :ok); return render_interactor_error(result) if result.failure?; render json: { data: ::PlatformSerializers.video(result.video) }, status: status; end
    end
  end
end
