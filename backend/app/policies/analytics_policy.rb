# frozen_string_literal: true
class AnalyticsPolicy < ApplicationPolicy
  def overview? = view?
  def snapshots? = view?
  def sync? = user.has_permission?("analytics.sync")
  private
  def view? = user.has_permission?("analytics.view")
end
