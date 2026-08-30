# frozen_string_literal: true
module Api
  module V1
    class CommentsController < BaseController
      def index; authorize Comment; result = Comments::List.call(organization: current_organization, publication_id: params[:publication_id]); render json: { data: result.comments.map { |c| ::PlatformSerializers.comment(c) } }; end
      def sync
        authorize Comment, :sync?
        result = Comments::Sync.call(
          organization: current_organization,
          publication_id: params[:publication_id],
          social_account_id: params[:social_account_id]
        )
        return render_interactor_error(result) if result.failure?

        head :accepted
      end
      def reply; authorize Comment, :reply?; result = Comments::Reply.call(organization: current_organization, comment_id: params[:id], body: params.require(:body)); return render_interactor_error(result) if result.failure?; render json: { data: ::PlatformSerializers.comment(result.comment) }; end
    end
  end
end
