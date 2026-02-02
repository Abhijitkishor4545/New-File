import java.util.*;

public class Abhi1 {
    public static void main(String[] args) throws Throwable {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int n = sc.nextInt();
        int nums[][] = new int[m][n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                nums[i][j] = sc.nextInt();
            }
        }
        int[][] ans = BooleanMatrixProblem(m, n, nums);
        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                System.out.print(ans[i][j] + " ");
            }
            System.out.print("\n");
        }
    }

    public static int[][] BooleanMatrixProblem(int m, int n, int[][] mat) {

        for (int i = 0; i < m; m++) {
            for (int j = 0; j < n; j++) {
                if (mat[i][j] == 1) {
                    for (int row = 0; row < m; row++) {
                        System.out.print("1");
                    }
                } else {
                    for (int row = 0; row < m; row++) {
                        System.out.print("0");
                    }
                }
            }
        }
        return mat;

    }
}