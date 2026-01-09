export function Footer() {
    return (
        <footer className="py-6 px-4 md:px-6 border-t">
            <p className="text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} SMC Signals. This platform provides educational trading insights only. Not financial advice.
            </p>
        </footer>
    );
}
