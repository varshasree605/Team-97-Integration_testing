Feature: Shopping API Integration

  Scenario: Successful order
    Given user has balance 500
    And product price is 300
    When the user sends order request
    Then response should be "Order Success"

  Scenario: Failed order
    Given user has balance 100
    And product price is 300
    When the user sends order request
    Then response should be "Order Failed"
