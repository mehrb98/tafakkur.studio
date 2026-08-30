# frozen_string_literal: true

module Storage
  class DetectDuplicates
    include Interactor

    def call
      context.candidates ||= Hash.new { |hash, key| hash[key] = [] }
      checksums = context.organization.storage_files.ready.where.not(checksum: [nil, ""]).group(:checksum).having("COUNT(*) > 1").pluck(:checksum)
      context.candidates[:duplicates].concat(context.organization.storage_files.ready.where(checksum: checksums).group_by(&:checksum).values.flatten)
    end
  end
end
