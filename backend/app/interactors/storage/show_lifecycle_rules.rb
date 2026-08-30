# frozen_string_literal: true

module Storage
  class ShowLifecycleRules
    include Interactor

    def call
      context.lifecycle_rule = context.organization.storage_lifecycle_rule || context.organization.create_storage_lifecycle_rule!
    end
  end
end
