# frozen_string_literal: true

module Api
  module V1
    module Storage
      class OverviewController < BaseController
        def show
          authorize :storage, :overview?
          result = ::Storage::ComputeUsage.call(organization: current_organization)
          return render_interactor_error(result) if result.failure?

          render json: { data: result.overview }
        end
      end
    end
  end
end
