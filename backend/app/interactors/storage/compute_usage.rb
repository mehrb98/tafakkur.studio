# frozen_string_literal: true

module Storage
  class ComputeUsage
    include Interactor

    def call
      files = context.organization.storage_files.where.not(status: "deleted")
      totals = files.group(:file_type).sum(:size_bytes)
      total = totals.values.sum
      usage = context.organization.storage_usage || context.organization.build_storage_usage
      usage.assign_attributes(
        total_bytes: total,
        file_count: files.count,
        **StorageFile::FILE_TYPES.index_with { |type| totals[type].to_i }.transform_keys { |type| :"#{type}_bytes" }
      )
      usage.save!

      capacity = ENV.fetch("STORAGE_CAPACITY_BYTES", 100.gigabytes).to_i
      daily_bytes = files
        .where(created_at: 29.days.ago.beginning_of_day..Time.current)
        .group(Arel.sql("DATE(created_at)"))
        .sum(:size_bytes)

      daily_counts = files
        .where(created_at: 29.days.ago.beginning_of_day..Time.current)
        .group(Arel.sql("DATE(created_at)"))
        .count

      growth = (0..29).map do |offset|
        day = offset.days.ago.to_date
        key = daily_bytes.keys.find { |k| k.to_s == day.to_s } || day
        { date: day.iso8601, value: daily_bytes[key].to_i }
      end.reverse

      files_per_day = (0..29).map do |offset|
        day = offset.days.ago.to_date
        key = daily_counts.keys.find { |k| k.to_s == day.to_s } || day
        { date: day.iso8601, value: daily_counts[key].to_i }
      end.reverse

      distribution = totals.map { |name, value| { name: name.to_s, value: value.to_i } }

      context.usage = usage
      context.overview = {
        total_capacity: capacity,
        used: total,
        available: [capacity - total, 0].max,
        total_files: files.count,
        distribution: distribution,
        growth: growth,
        files_per_day: files_per_day,
        capacity_bytes: capacity,
        used_bytes: total,
        available_bytes: [capacity - total, 0].max
      }
    end
  end
end
