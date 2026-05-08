Feature: Ecommerce validation

    @Regression
Scenario: Placing an order for a product
    Given a login to Ecommerce application with "John.does@gmail.com" and "John@123"
    When Add "zara coat 3" to cart
    Then verify "zara coat 3" is displayed in the cart
    When Enter valid details and place the order
    Then Verify order in present in the order history

    @Regression
Scenario Outline: Scenario Outline name: Placing an order for a product 2
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verity error message is displayed

    Examples:
        | username             | password   |
        | John.does@gmail.com  | John@1234  |