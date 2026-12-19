// This complete Java example extends ByteQuest's simplified integer exercise.
// Save as PracticeWallet.java and run with: java PracticeWallet.java
public final class PracticeWallet {
    private int balance;

    public PracticeWallet(int openingCredits) {
        if (openingCredits < 0) {
            throw new IllegalArgumentException("Opening credits must be nonnegative");
        }
        balance = openingCredits;
    }

    public int balance() {
        return balance;
    }

    public boolean spend(int cost) {
        if (cost < 0 || cost > balance) {
            return false;
        }
        balance -= cost;
        return true;
    }

    public static void main(String[] args) {
        WalletChecks.run();
    }
}

final class WalletChecks {
    private static void expect(boolean condition, String requirement) {
        if (!condition) throw new AssertionError(requirement);
        System.out.println("Passed: " + requirement);
    }

    static void run() {
        PracticeWallet wallet = new PracticeWallet(4);
        PracticeWallet other = new PracticeWallet(4);
        // Uncomment the next line to see the compiler prevent a direct write.
        // wallet.balance = -3;
        expect(!wallet.spend(-2) && wallet.balance() == 4, "Reject a negative cost");
        expect(!wallet.spend(5) && wallet.balance() == 4, "Reject overspending");
        expect(wallet.spend(0) && wallet.balance() == 4, "Accept a free item");
        expect(wallet.spend(1) && wallet.balance() == 3, "Store a successful purchase");
        expect(wallet.spend(3) && wallet.balance() == 0, "Allow an exact payment");
        expect(!wallet.spend(1) && wallet.balance() == 0, "Preserve an empty wallet");
        expect(other.balance() == 4, "Keep each wallet independent");

        boolean rejected = false;
        try {
            new PracticeWallet(-1);
        } catch (IllegalArgumentException expected) {
            rejected = true;
        }
        expect(rejected, "Reject a negative starting balance");
    }
}
