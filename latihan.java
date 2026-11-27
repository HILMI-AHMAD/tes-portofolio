import java.util.Scanner;

public class latihan {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // 1. Input ukuran matriks n
        System.out.print("Masukkan ukuran matriks n (untuk matriks n x n): ");
        int n = scanner.nextInt();

        int[][] matriksA = new int[n][n];
        int[][] matriksB = new int[n][n];
        int[][] matriksC = new int[n][n];

        // 2. Input elemen Matriks A
        System.out.println("\nMasukkan elemen Matriks A:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print("A[" + (i + 1) + "][" + (j + 1) + "]: ");
                matriksA[i][j] = scanner.nextInt();
            }
        }

        // 3. Input elemen Matriks B
        System.out.println("\nMasukkan elemen Matriks B:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print("B[" + (i + 1) + "][" + (j + 1) + "]: ");
                matriksB[i][j] = scanner.nextInt();
            }
        }

        // 4. BAGIAN INI YANG WAJIB ADA SEBELUM MENCETAK HASIL:
        // Proses penjumlahan Matriks A dan B ke Matriks C
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matriksC[i][j] = matriksA[i][j] + matriksB[i][j];
            }
        }

        // 5. Menampilkan hasil penjumlahan
        System.out.println("\nHasil Penjumlahan Matriks C = A + B:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matriksC[i][j] + "\t");
            }
            System.out.println();
        }

        scanner.close();
    }
}