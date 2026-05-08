Feature: Ecommerce validation 2
@Validation
Scenario Outline: Scenario Outline name: Placing an order for a product 2
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verity error message is displayed

    Examples:
        | username             | password   |
        | John.does@gmail.com  | John@1234  |