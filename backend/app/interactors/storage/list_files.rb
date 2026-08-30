# frozen_string_literal: true

module Storage
  class ListFiles
    include Interactor

    def call
      files = context.organization.storage_files
      files = files.where("filename ILIKE ?", "%#{ActiveRecord::Base.sanitize_sql_like(context.q)}%") if context.q.present?
      %i[file_type status bucket].each { |filter| files = files.where(filter => context.public_send(filter)) if context.public_send(filter).present? }
      sort = context.sort.to_s.in?(%w[created_at size_bytes filename]) ? context.sort : "created_at"
      direction = context.direction.to_s.casecmp("asc").zero? ? :asc : :desc
      page = [context.page.to_i, 1].max
      per_page = (context.per_page.presence || 25).to_i.clamp(1, 100)
      total = files.count
      context.files = files.order(sort => direction).offset((page - 1) * per_page).limit(per_page)
      context.pagination = { page: page, per_page: per_page, total: total, total_pages: (total.to_f / per_page).ceil }
    end
  end
end
