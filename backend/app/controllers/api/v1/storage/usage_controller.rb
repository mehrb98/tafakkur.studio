# frozen_string_literal: true

module Api
  module V1
    module Storage
      class UsageController < BaseController
        def show
          authorize :storage, :usage?

          result = ::Storage::ComputeUsage.call(organization: current_organization)
          return render_interactor_error(result) if result.failure?

          render json: {
            data: {
              growth: result.overview[:growth],
              files_per_day: result.overview[:files_per_day],
              distribution: result.overview[:distribution],
              usage: result.usage.as_json
            }
          }
        end
      end
    end
  end
end
