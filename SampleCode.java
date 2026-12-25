
public class SampleCode {

    static int calc(int a, int b) {
        if (a > 50 && b > 50) {
            return a + b;
        }
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(calc(60, 70));
    }
}
