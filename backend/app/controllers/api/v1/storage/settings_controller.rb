# frozen_string_literal: true

module Api
  module V1
    module Storage
      class SettingsController < BaseController
        def show
          authorize :storage, :settings?

          result = ::Storage::ShowLifecycleRules.call(organization: current_organization)
          return render_interactor_error(result) if result.failure?

          render json: { data: serialize_rule(result.lifecycle_rule) }
        end

        def update
          authorize :storage, :settings?

          result = ::Storage::UpdateLifecycleRules.call(
            organization: current_organization,
            attributes: lifecycle_params.to_h.symbolize_keys
          )
          return render_interactor_error(result) if result.failure?

          render json: { data: serialize_rule(result.lifecycle_rule) }
        end

        private

        def lifecycle_params
          params.permit(
            :temporary_retention_days,
            :failed_retention_days,
            :unused_archive_days,
            :auto_apply
          )
        end

        def serialize_rule(rule)
          {
            temporary_retention_days: rule.temporary_retention_days,
            failed_retention_days: rule.failed_retention_days,
            unused_archive_days: rule.unused_archive_days,
            auto_apply: rule.auto_apply
          }
        end
      end
    end
  end
end
